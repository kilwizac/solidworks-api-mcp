---
type: method
interface: IModelDoc2
member: SelectLoop
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, selections, ui]
---

# IModelDoc2.SelectLoop

Selects the loop that corresponds to the selected edge.

## Signature

```csharp
void SelectLoop()
```

## Remarks

This method associates the loop with the selected edge in the ISelectionMgr; it does not add an item to the ISelectionMgr. To find out if the selected edge has an associated loop, use ISelectionMgr::GetSelectedObjectLoop2.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
