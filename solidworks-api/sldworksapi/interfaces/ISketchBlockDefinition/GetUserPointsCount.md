---
type: method
interface: ISketchBlockDefinition
member: GetUserPointsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches, ui]
---

# ISketchBlockDefinition.GetUserPointsCount

Gets the number of user points in this block definition.

## Signature

```csharp
System.Int32 GetUserPointsCount()
```

## Return Value

Number of user points

## Remarks

Call this method before calling ISketchBlockDefinition::IGetUserPoints to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockDefinition.GetUserPoints`
