---
type: method
interface: IComponent2
member: GetBodies3
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP4
categories: [assemblies]
---

# IComponent2.GetBodies3

Gets the bodies in this component.

## Signature

```csharp
System.Object GetBodies3(System.Int32 BodyType, out System.Object BodiesInfo)
```

## Parameters

- `BodyType` (System.Int32): Type of body as defined by swBodyType_e
- `BodiesInfo` (System.Object): Array of information about the returned bodies as defined in swBodyInfo_e

## Return Value

Array of bodies in the component

## Remarks

This method:
- Only supports solid and surface bodies and part components,

- May vary the order in which bodies are returned,

- Supports lightweight components (the now obsolete IComponent2::GetBodies does not),

- and -

- Returns an array in BodiesInfo containing information about bodies that indicates whether they are normal or user bodies. User bodies are original component bodies that have been modified in an assembly (e.g., a normal component body is cut in the assembly, resulting in two user component bodies). User bodies are not created for surface bodies.

## Availability

SOLIDWORKS 2009 SP4 and later

## Examples

- [IView::GetVisibleDrawingComponents](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IView~GetVisibleDrawingComponents.html)
- [Get Bodies in Components (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bodies_in_Components_Example_CSharp.htm)
- [Get Bodies in Components (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bodies_in_Components_Example_VBNET.htm)
- [Get Bodies in Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bodies_in_Components_Example_VB.htm)
- [Get Bodies in Components (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bodies_in_Components_Example_CPlusPlus_COM.htm)

## See Also

- `IComponent2.EnumBodies2`
- `IComponent2.GetBody`
- `IComponent2.IGetBody`
- `IPartDoc.GetBodies2`
- `IBody2.IsSheetMetal`
