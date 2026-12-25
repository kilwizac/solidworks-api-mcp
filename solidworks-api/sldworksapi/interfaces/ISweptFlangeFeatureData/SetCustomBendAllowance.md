---
type: method
interface: ISweptFlangeFeatureData
member: SetCustomBendAllowance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# ISweptFlangeFeatureData.SetCustomBendAllowance

Sets the custom bend allowance for this swept flange feature.

## Signature

```csharp
void SetCustomBendAllowance(System.Object PBendData)
```

## Parameters

- `PBendData` (System.Object): ICustomBendAllowance

## Remarks

This method is valid only when creating the swept flange and only if ISweptFlangeFeatureData::UseDefaultBendAllowance is false.

Use ISweptFlangeFeatureData::GetCustomBendAllowance to specify PBendData.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
