---
type: method
interface: IDisplayDimension
member: GetBentLeaderLength
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# IDisplayDimension.GetBentLeaderLength

Gets the length of the bent leader to use when displaying this dimension.

## Signature

```csharp
System.Double GetBentLeaderLength()
```

## Return Value

Length of the bent leader in system units

## Remarks

This method returns the length of the bent leader regardless of how the dimension is currently being displayed. Even if the dimension is not currently being displayed with a bent leader, this method still returns the length.

If the dimension is using the document default setting for dimension bent leader length, this method returns that value. You can use IDisplayDimension::GetUseDocBentLeaderLength to determine if this dimension is using the document default setting for dimension
bent leader length or not.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDisplayDimension.SetBentLeaderLength`
- `IDisplayDimension.GetUseDocBentLeaderLength`
