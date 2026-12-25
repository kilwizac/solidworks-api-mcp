---
type: property
interface: IDerivedPartFeatureData
member: ImportCutListProperties
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, file-io, parts]
readonly: false
---

# IDerivedPartFeatureData.ImportCutListProperties

Gets or sets whether to import cut list properties with the derived part feature.

## Signature

```csharp
System.Boolean ImportCutListProperties {get; set;}
```

## Return Value

True to import its cut list properties, false to not

## Remarks

This property is valid only if:
- the derived part has cut list properties,

- and -

- IDerivedPartFeatureData::ImportSheetMetalInformation is not specified.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
