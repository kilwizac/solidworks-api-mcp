---
type: method
interface: IAssemblyDoc
member: IMirrorComponents
returns: Component2
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.IMirrorComponents

Obsolete. Superseded by IAssemblyDoc::MirrorComponents2.

## Signature

```csharp
Component2 IMirrorComponents(System.Object Plane, System.Int32 InstanceCount, ref Component2 ComponentsToInstance, System.Int32 MirrorCount, ref Component2 ComponentsToMirror, System.Int32 NameCount, ref System.String MirroredComponentFilenames, System.Boolean RecreateMates, System.Int32 ComponentModifier, System.String ComponentNameModifier, System.String MirroredFileLocation, System.Boolean CopyCustomProperties)
```

## Parameters

- `Plane` (System.Object): Plane or planar face about which to mirror the components
- `InstanceCount` (System.Int32): Number of instances of the components to mirror
- `ComponentsToInstance` (Component2): Array of instances of the component to mirror
- `MirrorCount` (System.Int32): Number of components to mirror
- `ComponentsToMirror` (Component2): Array of components to mirror
- `NameCount` (System.Int32): Number of filenames for the newly created mirrored assemblies or parts
- `MirroredComponentFilenames` (System.String): Array of filenames for the newly created mirrored assemblies or parts
- `RecreateMates` (System.Boolean): True to preserve any mates between the selected components if more than one component is to be mirrored, false to not
- `ComponentModifier` (System.Int32): Prefix or suffix for the newly mirrored components if MirroredComponentFilenames is not specified, as defined by swMirrorComponentNameModifier_e
- `ComponentNameModifier` (System.String): String to add to the prefix or suffix of the name of the newly mirrored components if MirroredComponentFilenames is not specified
- `MirroredFileLocation` (System.String): Name of the folder where to store the file of the newly created mirrored components
- `CopyCustomProperties` (System.Boolean): True to copy the custom properties from the selected components to the mirrored components, false to not

## Return Value

- in-process, unmanaged C++: Pointer to an array of newly created components

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IAssemblyDoc.MirrorComponents`
