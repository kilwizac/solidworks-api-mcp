---
type: method
interface: IAssemblyDoc
member: MirrorComponents
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.MirrorComponents

Obsolete. Superseded by IAssemblyDoc::MirrorComponents2.

## Signature

```csharp
System.Object MirrorComponents(System.Object Plane, System.Object ComponentsToInstance, System.Object ComponentsToMirror, System.Object MirroredComponentFilenames, System.Boolean RecreateMates, System.Int32 ComponentModifier, System.String ComponentNameModifier, System.String MirroredFileLocation, System.Boolean CopyCustomProperties)
```

## Parameters

- `Plane` (System.Object): Plane or planar face about which to mirror the components
- `ComponentsToInstance` (System.Object): Array of instances of the component to mirror
- `ComponentsToMirror` (System.Object): Array of components to mirror
- `MirroredComponentFilenames` (System.Object): Array of filenames for the newly created mirrored assemblies or parts
- `RecreateMates` (System.Boolean): True to preserve any mates between the selected components if more than one component is to be mirrored, false to not
- `ComponentModifier` (System.Int32): Prefix or suffix for the newly mirrored components if MirroredComponentFilenames is not specified, as defined by swMirrorComponentNameModifier_e
- `ComponentNameModifier` (System.String): String to add to the prefix or suffix of the name of the newly mirrored component if MirroredComponentFilenames is not specified
- `MirroredFileLocation` (System.String): Name of the folder where to store the file of the newly created mirrored components
- `CopyCustomProperties` (System.Boolean): True to copy the custom properties from the selected components to the mirrored components, false to not

## Return Value

Array of the newly created components

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
