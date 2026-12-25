---
type: method
interface: ISweptFlangeFeatureData
member: GetGaugeTableParameters
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# ISweptFlangeFeatureData.GetGaugeTableParameters

Gets the gauge table parameters object.

## Signature

```csharp
System.Object GetGaugeTableParameters()
```

## Return Value

ISheetMetalGaugeTableParameters

## Remarks

This method is valid only if ISweptFlangeFeatureData::UseGaugeTable is true.

## Availability

SOLIDWORKS 2021 SP0 and later

## Examples

- [ISheetMetalGaugeTableParameters](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISheetMetalGaugeTableParameters.html)

## See Also

- `ISweptFlangeFeatureData.SetGaugeTableParameters`
