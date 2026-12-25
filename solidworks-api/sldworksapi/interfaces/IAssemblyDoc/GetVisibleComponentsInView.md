---
type: method
interface: IAssemblyDoc
member: GetVisibleComponentsInView
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.GetVisibleComponentsInView

Gets a list of visible components in this assembly to save as solid bodies.

## Signature

```csharp
System.Object GetVisibleComponentsInView()
```

## Return Value

Array of visible components in this assembly

## Remarks

One way to save an assembly as a multibody part document is to save the visible components in the assembly document as solid bodies. This method corresponds to the Exterior Components option in the File, Save As dialog box. For more information about saving assemblies as multibody documents, see SOLIDWORKS Help.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IAssemblyDoc.IGetVisibleComponentsInView`
