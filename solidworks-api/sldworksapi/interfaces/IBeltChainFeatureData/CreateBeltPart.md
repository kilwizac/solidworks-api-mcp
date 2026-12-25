---
type: property
interface: IBeltChainFeatureData
member: CreateBeltPart
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features, parts]
readonly: false
---

# IBeltChainFeatureData.CreateBeltPart

Gets and sets whether to create a new part that contains the belt sketch.

## Signature

```csharp
System.Boolean CreateBeltPart {get; set;}
```

## Return Value

True to create a belt part, false to not

## Remarks

If this property is set to true, use IBeltChainFeatureData::AccessBeltPart to get the belt part.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IBeltChainFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBeltChainFeatureData.html)
