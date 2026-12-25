---
type: method
interface: ISketchBlockDefinition
member: GetParabolaCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockDefinition.GetParabolaCount

Gets the number of parabolas in this block definition.

## Signature

```csharp
System.Int32 GetParabolaCount()
```

## Return Value

Number of parabolas

## Remarks

Call this method before calling ISketchBlockDefinition::IGetParabolas to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockDefinition.GetParabolas`
