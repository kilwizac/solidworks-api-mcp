---
type: method
interface: IAssemblyDoc
member: IAddComponents2
returns: Component2
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.IAddComponents2

Obsolete. Superseded by IAssemblyDoc::IAddComponents3.

## Signature

```csharp
Component2 IAddComponents2(ref System.Int32 Count, ref System.String Names, ref System.Double Transforms)
```

## Parameters

- `Count` (System.Int32): Number of components to add
- `Names` (System.String):

  - in-process, unmanaged C++: Pointer to an array of strings of component file names

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `Transforms` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of doubles of component transforms

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

- in-process, unmanaged C++: Pointer to an array of IComponent2

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

The array of file names represents all of the components that you want to add to the assembly. If there is more than one instance of a given component, make sure to specify the file name for each instance of the component that you want to add.

The array of transforms consists of [count x 16] doubles. There should be one transform for each component to be added.

The application must allocate the array of components, and it is also responsible for releasing the returned array of components.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Components and Transforms (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Components_and_Transforms_Example_CPlusPlus_COM.htm)

## See Also

- `IAssemblyDoc.AddComponents`
