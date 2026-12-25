---
type: method
interface: IBendsFeatureData
member: SetCustomBendAllowance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IBendsFeatureData.SetCustomBendAllowance

Sets the custom bend allowance for the Flatten-Bends/Process-Bends feature.

## Signature

```csharp
void SetCustomBendAllowance(CustomBendAllowance PBendData)
```

## Parameters

- `PBendData` (CustomBendAllowance): ICustomBendAllowance

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IBendsFeatureData.GetCustomBendAllowance`
- `IBendsFeatureData.UseDefaultBendAllowance`
