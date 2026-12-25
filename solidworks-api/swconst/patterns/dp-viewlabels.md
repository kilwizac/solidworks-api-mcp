---
type: pattern
title: Document Properties > Views
categories: [documents]
---

# Document Properties > Views

[Picture on the help page: DP_ViewLabels.gif]

| Setting | Get/Set Methods | Return Value or <Value> | Comments |
|---|---|---|---|
| Text - Font... | IModelDocExtension::GetUserPreferenceTextFormat(swUserPreferenceTextFormat_e.swDetailingViewTextFormat, swUserPreferenceOption_e.swDetailingNoOptionSpecified); IModelDocExtension::SetUserPreferenceTextFormat(swUserPreferenceTextFormat_e.swDetailingViewTextFormat, swUserPreferenceOption_e.swDetailingNoOptionSpecified, <Value>) | See ITextFormat for font options | To set font property values, implement ITextFormat, set the appropriate ITextFormat member values, and pass the ITextFormat object in the API set method |
