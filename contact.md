---
layout: page
title: Contact
subtitle: "Questions, corrections and guide suggestions."
description: "Contact Watcho Time with a question, correction or guide suggestion."
permalink: /contact/
---

<p>Have a question about a guide, spotted an error, or want to suggest a topic? Use the form below. Messages are read personally, though a reply can take a few days.</p>

{% if site.contact_form_endpoint and site.contact_form_endpoint != "" %}
<form action="{{ site.contact_form_endpoint }}" method="POST" class="wt-form">
  <input type="hidden" name="_subject" value="New message from Watcho Time">
  <input type="hidden" name="_next" value="{{ '/thanks/' | absolute_url }}">
  <input type="text" name="_gotcha" style="display:none" tabindex="-1" autocomplete="off">

  <div class="form-group">
    <label for="contact-name">Name</label>
    <input type="text" class="form-control" id="contact-name" name="name" autocomplete="name" required>
  </div>

  <div class="form-group">
    <label for="contact-email">Email</label>
    <input type="email" class="form-control" id="contact-email" name="email" autocomplete="email" required>
    <small class="form-text text-muted">Used only to reply to you. It is not added to a mailing list.</small>
  </div>

  <div class="form-group">
    <label for="contact-message">Message</label>
    <textarea class="form-control" id="contact-message" name="message" rows="6" required></textarea>
  </div>

  <button type="submit" class="btn btn-primary">Send message</button>
</form>
{% else %}
<div class="alert alert-info" role="status">
  <strong>The contact form is being set up.</strong> It will be available here shortly. Thank you for your patience.
</div>
{% endif %}
