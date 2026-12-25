---
type: method
interface: IPartDoc
member: ICreateNewBody2
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, geometry, parts, ui]
---

# IPartDoc.ICreateNewBody2

Creates a new body to use for import sewing operations and returns it to the caller.

## Signature

```csharp
Body2 ICreateNewBody2()
```

## Return Value

Body

## Remarks

The intention is that with a handle on such a (initially empty) body, appropriate construction methods (for example, IBody2::CreateTrimmedSurface) can be called that eventually amount to a non-trivial object.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Imported Surface Body from Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Imported_Surface_Body_from_Sketch_Example_CSharp.htm)

## See Also

- `IPartDoc.CreateNewBody`
