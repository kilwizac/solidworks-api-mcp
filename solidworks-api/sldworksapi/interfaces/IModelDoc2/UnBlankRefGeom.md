---
type: method
interface: IModelDoc2
member: UnBlankRefGeom
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.UnBlankRefGeom

Shows the selected, hidden reference geometry in the graphics window.

## Signature

```csharp
void UnBlankRefGeom()
```

## Remarks

If you select a reference plane and call this method, then the plane will be visible in the graphics area. This method has the same effect as selecting an item and choosing Show on the shortcut menu.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.BlankRefGeom`
