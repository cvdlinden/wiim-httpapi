---
aside: false
outline: false
title: API Reference
---

<script setup>
import spec from '../openapi.json'
import pdfMeta from './.vitepress/pdf-meta.json'
import { withBase } from 'vitepress'
</script>

<OAIntroduction :spec="spec" />

## Download the API as a PDF

**For offline reference:** <a :href="withBase('/' + pdfMeta.fileName)" target="_blank">Download full API Reference as PDF (v{{ pdfMeta.version }})</a>
