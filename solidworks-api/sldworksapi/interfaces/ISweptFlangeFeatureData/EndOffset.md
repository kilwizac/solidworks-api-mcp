---
type: property
interface: ISweptFlangeFeatureData
member: EndOffset
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.EndOffset

Gets or sets the end offset of this swept flange feature.

## Signature

```csharp
System.Double EndOffset {get; set;}
```

## Return Value

End offset

## Remarks

This property is valid only if ISweptFlangeFeatureData::Path is an open loop.

If you want the swept flange to span the entire edge of the model, set both this property and ISweptFlangeFeatureData::StartOffset to 0.0.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISweptFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweptFlangeFeatureData.html)
