---
type: method
interface: ISketchBlockDefinition
member: GetLineCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockDefinition.GetLineCount

Gets the number of lines in this block definition.

## Signature

```csharp
System.Int32 GetLineCount()
```

## Return Value

Number of lines

## Remarks

Call this method before calling ISketchBlockDefinition::IGetLines to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Block Instance in Part or Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Block_Instance_in_Part_or_Assembly_Example_VB.htm)

## See Also

- `ISketchBlockDefinition.GetLines`
