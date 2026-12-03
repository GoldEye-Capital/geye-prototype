<script lang="ts">
	import { formatDate } from '#lib/format.ts';
	import type { Profile } from '#lib/stubs/settings.ts';

	// Figma: the three sections of Profile & identity (61:222, 61:261, 61:292), drawn
	// the same on issuer Settings (85:246, 85:285, 85:316).
	// Each "Request a … change" link's destination isn't drawn (open question 23).
	let { profile }: { profile: Profile } = $props();
</script>

<section aria-labelledby="personal-heading">
	<header>
		<h2 id="personal-heading">Personal information</h2>
		<p>Core details used for your investor profile.</p>
		<a href="#not-designed" aria-label="Request a personal information change">[Edit icon]</a>
	</header>
	<dl>
		<dt>Display name</dt>
		<dd>{profile.displayName}</dd>
		<dt>Legal name</dt>
		<dd>{profile.legalName}</dd>
		<dt>Date of birth</dt>
		<dd>{formatDate(profile.dateOfBirth)}</dd>
		<dt>Identity verification</dt>
		<dd>{profile.identityVerified ? 'Verified' : '[Not verified]'}</dd>
	</dl>
</section>

<section aria-labelledby="contact-heading">
	<header>
		<h2 id="contact-heading">Contact details</h2>
		<p>How the club can reach you.</p>
		<a href="#not-designed" aria-label="Request a contact details change">[Edit icon]</a>
	</header>
	<dl>
		<dt>Email</dt>
		<dd>{profile.email}</dd>
		<dt>Phone number</dt>
		<dd>{profile.phone}</dd>
		<dt>Communication status</dt>
		<dd>{profile.emailConfirmed ? 'Email confirmed' : '[Email not confirmed]'}</dd>
	</dl>
</section>

<section aria-labelledby="residence-heading">
	<header>
		<h2 id="residence-heading">Residence & tax residency</h2>
		<p>Information used for eligibility and reporting.</p>
		<a href="#not-designed" aria-label="Request a residency information change">[Edit icon]</a>
	</header>
	<dl>
		<dt>Residential address</dt>
		<dd>{profile.address}</dd>
		<dt>Country of tax residence</dt>
		<dd>{profile.taxCountry}</dd>
		<dt>Tax identification</dt>
		<dd>{profile.taxIdMasked}</dd>
	</dl>
</section>

<p>[Note: changes to regulated identity or tax fields may need review]</p>
