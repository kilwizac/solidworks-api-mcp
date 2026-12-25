---
type: property
interface: IDerivedPartFeatureData
member: ImportSheetMetalInformation
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, file-io, parts]
readonly: false
---

# IDerivedPartFeatureData.ImportSheetMetalInformation

Gets or sets how to import sheet metal information with the derived part feature.

## Signature

```csharp
System.Int32 ImportSheetMetalInformation {get; set;}
```

## Return Value

How to import sheet metal information as defined in swImportSheetMetalInformation_e

## Remarks

This property:
- is valid only if the part being inserted is a sheet metal part.
- is not valid if IDerivedPartFeatureData::ImportCutListProperties is set to true.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
