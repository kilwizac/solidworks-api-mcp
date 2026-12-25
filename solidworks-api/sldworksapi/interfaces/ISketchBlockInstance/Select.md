---
type: method
interface: ISketchBlockInstance
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [selections, sketches]
---

# ISketchBlockInstance.Select

Selects and marks the block instance.

## Signature

```csharp
System.Boolean Select(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True appends the detail circle to the selection list, false replaces the selection list with this block instance
- `Data` (SelectData): ISelectData object

## Return Value

True if the block instance is selected, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Block Definitions in Part or Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Block_Definitions_in_Part_or_Assembly_Example_VB.htm)
