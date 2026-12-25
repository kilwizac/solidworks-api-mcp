---
type: property
interface: ISweptFlangeFeatureData
member: StartOffset
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.StartOffset

Gets or sets the start offset of this swept flange feature.

## Signature

```csharp
System.Double StartOffset {get; set;}
```

## Return Value

Start offset

## Remarks

This property is valid only if ISweptFlangeFeatureData::Path is an open loop.

If you want the swept flange to span the entire edge of the model, set both this property and ISweptFlangeFeatureData::EndOffset to 0.0.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISweptFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweptFlangeFeatureData.html)
