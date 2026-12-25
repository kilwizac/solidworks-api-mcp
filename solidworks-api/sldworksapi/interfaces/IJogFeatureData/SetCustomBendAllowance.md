---
type: method
interface: IJogFeatureData
member: SetCustomBendAllowance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IJogFeatureData.SetCustomBendAllowance

Sets the custom bend allowance for this jog feature.

## Signature

```csharp
void SetCustomBendAllowance(CustomBendAllowance PBendData)
```

## Parameters

- `PBendData` (CustomBendAllowance): Pointer to the custom bend allowance

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IJogFeatureData.GetCustomBendAllowance`
- `IJogFeatureData.UseDefaultBendAllowance`
