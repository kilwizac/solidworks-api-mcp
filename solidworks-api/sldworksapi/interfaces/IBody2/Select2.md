---
type: method
interface: IBody2
member: Select2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, geometry, selections]
---

# IBody2.Select2

Selects this body and marks it.

## Signature

```csharp
System.Boolean Select2(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True appends the selection list, false replaces the selection list
- `Data` (SelectData): Pointer to the ISelectData object

## Return Value

True if the body was selected, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15

## Examples

- [Move Bodies (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Bodies_Example_CSharp.htm)
- [Move Bodies (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Bodies_Example_VBNET.htm)
- [Move Bodies (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Bodies_Example_VB.htm)
