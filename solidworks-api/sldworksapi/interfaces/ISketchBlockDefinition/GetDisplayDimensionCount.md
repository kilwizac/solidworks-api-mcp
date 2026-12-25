---
type: method
interface: ISketchBlockDefinition
member: GetDisplayDimensionCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [dimensions, sketches]
---

# ISketchBlockDefinition.GetDisplayDimensionCount

Gets the number of display dimensions in this block definition.

## Signature

```csharp
System.Int32 GetDisplayDimensionCount()
```

## Return Value

Number of display dimensions

## Remarks

Call this method before calling ISketchBlockDefinition::IGetDisplayDimensions to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Block Instance in Part or Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Block_Instance_in_Part_or_Assembly_Example_VB.htm)

## See Also

- `ISketchBlockDefinition.GetDisplayDimensions`
