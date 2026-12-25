---
type: property
interface: IDerivedPartFeatureData
member: ImportModelDimensions
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [dimensions, features, file-io, parts]
readonly: false
---

# IDerivedPartFeatureData.ImportModelDimensions

Gets or sets whether to import model dimensions with the derived part feature.

## Signature

```csharp
System.Boolean ImportModelDimensions {get; set;}
```

## Return Value

True to import its model dimensions, false to not

## Remarks

This property is valid onlty if IDerivedPartFeatureData::ImportSolidBodies is true.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
