---
type: property
interface: IDerivedPartFeatureData
member: ImportMaterial
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features, file-io, parts]
readonly: false
---

# IDerivedPartFeatureData.ImportMaterial

Gets or sets whether to import material with the derived part feature.

## Signature

```csharp
System.Boolean ImportMaterial {get; set;}
```

## Return Value

True to import its material, false to not

## Remarks

This property is valid only while the derived part is being inserted. It is not valid while it is being edited.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
