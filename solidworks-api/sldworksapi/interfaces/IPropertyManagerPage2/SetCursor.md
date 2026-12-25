---
type: method
interface: IPropertyManagerPage2
member: SetCursor
returns: void
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [ui]
---

# IPropertyManagerPage2.SetCursor

Sets the cursor after a selection is made in the SOLIDWORKS graphics area.

## Signature

```csharp
void SetCursor(System.Int32 Mode)
```

## Parameters

- `Mode` (System.Int32): Cursor as defined by swPropertyManagerPageCursors_e

## Remarks

Calling this method in IPropertyManagerPage2Hander8::OnSelectionboxListChanged enables the right-mouse button and cursor and allows an interactive user to:
- move to the next selection box on the PropertyManager page
- okay and close a PropertyManager page

after making a selection in the SOLIDWORKS graphics area.

## Availability

SOLIDWORKS 2010 SP0 and later

## Examples

- [IPropertyManagerPage2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPage2.html)
