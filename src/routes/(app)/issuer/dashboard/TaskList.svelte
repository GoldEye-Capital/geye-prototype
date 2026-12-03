<script lang="ts">
	import { formatDate } from '#lib/format.ts';
	import type { Task } from '#lib/stubs/dashboard.ts';

	// Figma: the task cards in `Your Tasks` (65:223, 65:245). Where the links go
	// isn't drawn (open question 25).
	let { tasks }: { tasks: Task[] } = $props();
</script>

{#if tasks.length === 0}
	<p>[Empty state: no tasks]</p>
{:else}
	<ul>
		{#each tasks as task (task.id)}
			<li>
				<article aria-labelledby="{task.id}-title">
					{#if task.kind === 'verify-bank-accounts'}
						<h3 id="{task.id}-title">Bank accounts to verify</h3>
						<p>{task.count} to verify</p>
						<a href="#not-designed">Verify accounts</a>
					{:else}
						<h3 id="{task.id}-title">Distribution awaiting approval</h3>
						<dl>
							<dt>Period</dt>
							<dd>{task.period}</dd>
							<dt>Record date</dt>
							<dd>{formatDate(task.recordDate)}</dd>
							<dt>Status</dt>
							<dd>{task.status}</dd>
						</dl>
						<p>{task.count} open distribution</p>
						<a href="#not-designed">Review distribution</a>
					{/if}
				</article>
			</li>
		{/each}
	</ul>
{/if}
