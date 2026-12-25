---
type: method
interface: IDrawingDoc
member: InsertCenterMark2
returns: CenterMark
docset: sldworksapi
deprecated: true
since_version: 2003 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.InsertCenterMark2

Obsolete. Superseded by IDrawingDoc::InsertCenterMark3.

## Signature

```csharp
CenterMark InsertCenterMark2(System.Int32 Style, System.Boolean Propagate)
```

## Parameters

- `Style` (System.Int32): Style as defined in swCenterMarkStyle_e
- `Propagate` (System.Boolean): True if the center mark should propagate throughout the pattern, false if not

## Return Value

Pointer to the centermark object

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
