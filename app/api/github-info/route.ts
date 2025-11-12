import { NextResponse } from 'next/server';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);

export async function GET() {
  try {
    // Try to get current repository info using git and gh CLI
    const { stdout: remoteUrl } = await execAsync('git config --get remote.origin.url', {
      cwd: process.cwd()
    }).catch(() => ({ stdout: '' }));

    if (!remoteUrl.trim()) {
      return NextResponse.json({
        success: false,
        message: 'No GitHub repository configured',
        hasRepo: false,
      });
    }

    // Parse GitHub URL to get owner and repo name
    const match = remoteUrl.match(/github\.com[:/](.+?)\/(.+?)(\.git)?$/);
    if (!match) {
      return NextResponse.json({
        success: false,
        message: 'Could not parse GitHub repository URL',
        hasRepo: false,
      });
    }

    const [, owner, repo] = match;
    const repoName = repo.replace('.git', '');
    const repoUrl = `https://github.com/${owner}/${repoName}`;

    // Try to get additional info using gh CLI
    let ghInfo = null;
    try {
      const { stdout: ghOutput } = await execAsync(`gh repo view ${owner}/${repoName} --json name,description,url,visibility,createdAt,pushedAt`, {
        cwd: process.cwd()
      });
      ghInfo = JSON.parse(ghOutput);
    } catch (error) {
      // gh CLI not authenticated or repo doesn't exist yet
      console.log('Could not fetch additional GitHub info:', error);
    }

    // Get latest commit info
    let commitInfo = null;
    try {
      const { stdout: commitHash } = await execAsync('git rev-parse HEAD', {
        cwd: process.cwd()
      });
      const { stdout: commitMessage } = await execAsync('git log -1 --pretty=%B', {
        cwd: process.cwd()
      });
      const { stdout: commitDate } = await execAsync('git log -1 --pretty=%ai', {
        cwd: process.cwd()
      });

      commitInfo = {
        hash: commitHash.trim().substring(0, 7),
        message: commitMessage.trim().split('\n')[0],
        date: commitDate.trim(),
      };
    } catch (error) {
      console.log('Could not fetch commit info:', error);
    }

    return NextResponse.json({
      success: true,
      hasRepo: true,
      repository: {
        owner,
        name: repoName,
        url: repoUrl,
        fullName: `${owner}/${repoName}`,
        ...ghInfo,
      },
      commit: commitInfo,
      links: {
        repo: repoUrl,
        code: `${repoUrl}/tree/main`,
        commits: `${repoUrl}/commits/main`,
        issues: `${repoUrl}/issues`,
      }
    });
  } catch (error) {
    console.error('Error getting GitHub info:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      hasRepo: false,
    }, { status: 500 });
  }
}
