---
type: method
interface: IComponent2
member: IGetTessTriStripNorms
returns: System.Single
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IComponent2.IGetTessTriStripNorms

Gets the normal vector for each of the triangles, which make up the shaded picture tessellation for this component.

## Signature

```csharp
System.Single IGetTessTriStripNorms()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of floats containing the tri-strip normals

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Tessellation information is available only when the component is loaded as lightweight.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IComponent2.GetTessTriStripNorms`
