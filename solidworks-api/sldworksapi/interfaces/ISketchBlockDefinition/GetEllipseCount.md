---
type: method
interface: ISketchBlockDefinition
member: GetEllipseCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockDefinition.GetEllipseCount

Gets the number of ellipses in this block definition.

## Signature

```csharp
System.Int32 GetEllipseCount()
```

## Return Value

Number of ellipses

## Remarks

Call this method before calling ISketchBlockDefinition::IGetEllipses to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockDefinition.GetEllipses`
