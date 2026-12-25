---
type: property
interface: IDerivedPartFeatureData
member: ImportCustomProperties
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, file-io, parts]
readonly: false
---

# IDerivedPartFeatureData.ImportCustomProperties

Gets or sets which custom properties to import with the derived part feature.

## Signature

```csharp
System.Int32 ImportCustomProperties {get; set;}
```

## Return Value

Custom properties to import as defined in swImportPartCustomPropertiesToOptions_e

## Remarks

This property is valid when:
- the derived part has custom properties,

- and -

- IDerivedPartFeatureData::ImportSolidBodies is set to true.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
