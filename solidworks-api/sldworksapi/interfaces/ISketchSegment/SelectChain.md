---
type: method
interface: ISketchSegment
member: SelectChain
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [selections, sketches]
---

# ISketchSegment.SelectChain

Selects chains of entities attached to this sketch segment.

## Signature

```csharp
System.Boolean SelectChain(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True to append to the current selection list, false to replace the selection list
- `Data` (SelectData): ISelectData

## Return Value

True if successful, false if not

## Remarks

Before calling this method call ISelectionMgr::CreateSelectData to specify Data.

This method is equivalent to right-clicking a sketch segment and selecting Select Chain. The chain of entities in each direction is selected. Selection ends when a branch in the chain is encountered.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Select Chains of Entities Attached to a Sketch Segment (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Chain_of_Entities_Example_VB.htm)
- [Select Chains of Entities Attached to a Sketch Segment (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Chain_of_Entities_Example_VBNET.htm)
- [Select Chains of Entities Attached to a Sketch Segment (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Chain_of_Entities_Example_CSharp.htm)
