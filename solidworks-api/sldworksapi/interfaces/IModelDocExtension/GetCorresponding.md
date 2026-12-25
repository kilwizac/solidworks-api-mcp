---
type: method
interface: IModelDocExtension
member: GetCorresponding
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2007 SP1
categories: [core, ui]
---

# IModelDocExtension.GetCorresponding

Obsolete. Superseded by IModelDocExtension::GetCorresponding2.

## Signature

```csharp
System.Object GetCorresponding(System.Object InputObject)
```

## Parameters

- `InputObject` (System.Object): Pointer to the Dispatch object in the assembly context

## Return Value

Pointer to the corresponding object in the underlying part, assembly, or subassembly document

## Remarks

Given an object in an assembly context, this method gets the corresponding object in the underlying component document regardless of whether the document is a part or an assembly.

You can use this method with any object assigned a persistent reference ID; for example, a IFeature, IAnnotation or ISketch object.

## Availability

SOLIDWORKS 2007 SP1, Revision Number 15.1

## Examples

- [Get Corresponding Note in Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Note_in_Assembly_Example_VB.htm)
- [Get Corresponding Note in Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Note_in_Part_Example_VB.htm)

## See Also

- `IModelDocExtension.GetCorrespondingEntity`
- `IComponent2.GetCorresponding`
- `IComponent2.GetCorrespondingEntity`
- `IComponent2.IGetCorrespondingEntity`
