---
type: method
interface: ISketchBlockDefinition
member: GetInstanceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockDefinition.GetInstanceCount

Gets the number of block instances of this block definition.

## Signature

```csharp
System.Int32 GetInstanceCount()
```

## Return Value

Number of block instances

## Remarks

Call this method before calling ISketchBlockDefinition::IGetInstances to get the size of the array for that method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get and Set Blocks in Any Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Blocks_Data_in_Any_Document_Example_VB.htm)
- [Get Blocks in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Blocks_in_Drawing_Example_VB.htm)

## See Also

- `ISketchBlockDefinition.GetInstances`
