---
type: method
interface: IAssemblyDoc
member: MirrorComponents2
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2015 SP0
categories: [assemblies, core, ui]
---

# IAssemblyDoc.MirrorComponents2

Obsolete. Superseded by IAssemblyDoc::MirrorComponents3.

## Signature

```csharp
System.Object MirrorComponents2(System.Object MirrorPlane, System.Object ComponentsToInstance, System.Object ComponentOrientations, System.Boolean OrientAboutCenterOfMass, System.Object ComponentsToMirror, System.Boolean CreateDerivedConfigurations, System.Object MirroredComponentFilenames, System.Int32 NameModifierType, System.String NameModifier, System.String MirroredComponentFileLocation, System.Int32 ImportOptions, System.Boolean BreakLinks, System.Boolean PreserveZAxis)
```

## Parameters

- `MirrorPlane` (System.Object): Reference plane or planar face about which to mirror the components
- `ComponentsToInstance` (System.Object): Array of seed components with which to create copy mirror components
- `ComponentOrientations` (System.Object): Array of swMirrorComponentOrientation_e values; valid only if ComponentsToInstance is not null
- `OrientAboutCenterOfMass` (System.Boolean): True to orient the mirror components about the center of mass, false to orient them about the bounding box center
- `ComponentsToMirror` (System.Object): Array of seed components with which to create opposite-hand mirror components
- `CreateDerivedConfigurations` (System.Boolean): True to create a derived configuration of the mirror components in the original assembly, false to create new part files; valid only if ComponentsToMirror and MirroredComponentFilenames are not null and NameModifierType is swMirrorComponentNameModifier_e.swMirrorComponentName_Custom
- `MirroredComponentFilenames` (System.Object): Array of mirror part file names whose names can be further modified by the settings of NameModifierType and NameModifier; if CreateDerivedConfigurations is true, then this array contains the names for the new configurations and NameModifierType must be swMirrorComponentNameModifier_e.swMirrorComponentName_Custom; valid only if ComponentsToMirror is not null
- `NameModifierType` (System.Int32): Mirror part file name modifier type as defined in swMirrorComponentNameModifier_e; valid only if ComponentsToMirror and MirroredComponentFilenames are not null
- `NameModifier` (System.String): Prefix or suffix to apply to file names of mirror parts; valid only if NameModifierType is swMirrorComponentNameModifier_e.swMirrorComponentName_Prefix or swMirrorComponentNameModifier_e.swMirrorComponentName_Suffix and ComponentsToMirror and if MirroredComponentFilenames are not null
- `MirroredComponentFileLocation` (System.String): Folder where to save the mirror parts; valid only if CreateDerivedConfigurations is false
- `ImportOptions` (System.Int32): Mirror transfer options as defined in swMirrorPartOptions_e
- `BreakLinks` (System.Boolean): True to break the links between the mirror parts and the original parts, false to keep the links
- `PreserveZAxis` (System.Boolean): True to mirror the Z-axis orientation in the mirror part, false to flip the Z-axis orientation in the mirror part

## Return Value

Array of mirror components

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0
