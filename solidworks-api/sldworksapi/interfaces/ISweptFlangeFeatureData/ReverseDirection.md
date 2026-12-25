---
type: property
interface: ISweptFlangeFeatureData
member: ReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.ReverseDirection

Gets or sets whether to reverse the direction of sheet metal thickness of this swept flange feature.

## Signature

```csharp
System.Boolean ReverseDirection {get; set;}
```

## Return Value

True to reverse direction of thickness, false to not

## Remarks

This property is valid only when creating the swept flange in a non-sheet-metal part.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISweptFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweptFlangeFeatureData.html)
