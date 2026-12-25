---
type: method
interface: ISweptFlangeFeatureData
member: GetCustomBendAllowance
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
---

# ISweptFlangeFeatureData.GetCustomBendAllowance

Gets the custom bend allowance object.

## Signature

```csharp
System.Object GetCustomBendAllowance()
```

## Return Value

ICustomBendAllowance

## Remarks

This method is valid only if ISweptFlangeFeatureData::UseDefaultBendAllowance is false.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29

## See Also

- `ISweptFlangeFeatureData.SetCustomBendAllowance`
