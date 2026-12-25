---
type: property
interface: ISplitBodyFeatureData
member: OverrideDefaultTemplateSettings
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features, geometry]
readonly: false
---

# ISplitBodyFeatureData.OverrideDefaultTemplateSettings

Gets or sets whether to use an alternate template to apply to all new part or assembly files created during the split operation.

## Signature

```csharp
System.Boolean OverrideDefaultTemplateSettings {get; set;}
```

## Return Value

True to use an alternate template, false to use the default template

## Remarks

Use ISplitBodyFeatureData::TemplatePath to specify the alternate template.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
