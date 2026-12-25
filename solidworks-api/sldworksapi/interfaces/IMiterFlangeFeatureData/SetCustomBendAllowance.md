---
type: method
interface: IMiterFlangeFeatureData
member: SetCustomBendAllowance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IMiterFlangeFeatureData.SetCustomBendAllowance

Sets the custom bend allowance for this miter flange feature.

## Signature

```csharp
void SetCustomBendAllowance(CustomBendAllowance PBendData)
```

## Parameters

- `PBendData` (CustomBendAllowance): Custom bend allowance

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMiterFlangeFeatureData.GetCustomBendAllowance`
- `IMiterFlangeFeatureData.UseDefaultBendAllowance`
