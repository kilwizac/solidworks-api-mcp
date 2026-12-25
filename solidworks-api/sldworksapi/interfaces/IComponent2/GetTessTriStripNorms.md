---
type: method
interface: IComponent2
member: GetTessTriStripNorms
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IComponent2.GetTessTriStripNorms

Gets the normal vector for each of the triangles, which make up the shaded picture tessellation for this component.

## Signature

```csharp
System.Object GetTessTriStripNorms()
```

## Return Value

Array containing the tri-strip normals

## Remarks

Tessellation information is available only when the component is loaded as lightweight.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IComponent2.IGetTessTriStripNorms`
