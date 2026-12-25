---
type: method
interface: IAssemblyDoc
member: UpdateBox
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [assemblies, core, ui]
---

# IAssemblyDoc.UpdateBox

Updates the bounding box for this assembly.

## Signature

```csharp
void UpdateBox()
```

## Remarks

Use this method to help avoid clipping in shaded display mode if the assembly bounds change; for example, if you modify a component location using IComponent2::Transform2.

## Examples

- [Recalculate Bounding Box (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Recalculate_Bounding_Box_Example_CSharp.htm)
- [Recalculate Bounding Box (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Recalculate_Bounding_Box_Example_VBNET.htm)
- [Recalculate Bounding Box (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Recalculate_Bounding_Box_Example_VB.htm)

## See Also

- `IAssemblyDoc.GetBox`
- `IAssemblyDoc.IGetBox`
- `IModelDocExtension.SetVisibleBox`
- `IModelDocExtension.RemoveVisibleBox`
- `IModelDocExtension.GetVisibleBox`
