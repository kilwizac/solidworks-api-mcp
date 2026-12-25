---
type: property
interface: ISplitBodyFeatureData
member: TemplatePath
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features, geometry]
readonly: false
---

# ISplitBodyFeatureData.TemplatePath

Gets or sets the template to use to make this Split feature.

## Signature

```csharp
System.String TemplatePath {get; set;}
```

## Return Value

Path and file name of the template

## Remarks

Set this property only if ISplitBodyFeatureData::OverrideDefaultTemplateSettings is set to true.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
