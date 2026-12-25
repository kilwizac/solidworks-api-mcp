---
type: method
interface: ISweptFlangeFeatureData
member: SetGaugeTableParameters
returns: void
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# ISweptFlangeFeatureData.SetGaugeTableParameters

Sets the gauge table parameters object.

## Signature

```csharp
void SetGaugeTableParameters(System.Object DispIn)
```

## Parameters

- `DispIn` (System.Object): ISheetMetalGaugeTableParameters

## Remarks

This method is valid only if ISweptFlangeFeatureData::UseGaugeTable is true.

Use ISweptFlangeFeatureData::GetGaugeTableParameters to specify DispIn.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## Examples

See the ISheetMetalGaugeTableParameters examples.
