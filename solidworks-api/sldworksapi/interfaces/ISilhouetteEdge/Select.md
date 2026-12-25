---
type: method
interface: ISilhouetteEdge
member: Select
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [drawings, geometry, selections]
---

# ISilhouetteEdge.Select

Obsolete. Superseded by ISilhouetteEdge::Select2.

## Signature

```csharp
System.Boolean Select(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True appends this selection to the selection list, false replaces the selection list with this selection
- `Data` (SelectData): SelectData object

## Return Value

True if the selection is successful, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
