---
type: method
interface: ISketchBlockDefinition
member: GetArcCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockDefinition.GetArcCount

Gets the number of arcs in this block definition.

## Signature

```csharp
System.Int32 GetArcCount()
```

## Return Value

Number of arcs

## Remarks

Call this method before calling ISketchBlockDefinition::IGetArcs to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Block Instance in Part or Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Block_Instance_in_Part_or_Assembly_Example_VB.htm)

## See Also

- `ISketchBlockDefinition.GetArcs`
