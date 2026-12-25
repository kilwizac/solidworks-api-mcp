---
type: property
interface: ISMGussetFeatureData
member: FilletGussetEdges
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features, geometry]
readonly: false
---

# ISMGussetFeatureData.FilletGussetEdges

Gets or sets whether to fillet the edges of this gusset.

## Signature

```csharp
System.Boolean FilletGussetEdges {get; set;}
```

## Return Value

True to fillet the edges of this gusset, false to not

## Remarks

This property is valid only if ISMGussetFeatureData::GussetType is set to 1.

After setting this property, set ISMGussetFeatureData::EdgeFilletRadius.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [ISMGussetFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.ISMGussetFeatureData.html)
