---
type: method
interface: ILoop2
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, selections]
---

# ILoop2.Select

Selects a loop in the graphics area.

## Signature

```csharp
System.Boolean Select(System.Object Edge, System.Boolean Append, System.Object SelectionData)
```

## Parameters

- `Edge` (System.Object): Edge of the loop (see Remarks)
- `Append` (System.Boolean): True to append this selection to the selection list, false to replace the selection list with this selection
- `SelectionData` (System.Object): ISelectData object

## Return Value

True if the loop is selected, false if not

## Remarks

This loop can share Edge with an adjacent loop, if it exists.

If Edge is:
- a valid edge on this loop, this method selects the adjacent loop.
- Nothing or null, this method selects this loop.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of ILoop2.Select](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILoop2~Select.html)

## See Also

- `DPartDocEvents_FlipLoopNotifyEventHandler`
- `DAssemblyDocEvents_FileDropNotifyEventHandler`
