---
type: interface
interface: IPartExplodeStep
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents, parts]
---

# IPartExplodeStep

Allows access to the explode step of an explode view of a multibody part.

## Remarks

This interface is valid only for an active current explode view of a multibody part. To create an explode view of a multibody part, call IPartDoc::CreateExplodedView.

The setter properties and methods of this interface:
- Always clear selection lists.
- Do not work if the Explode PropertyManager is open.
- Do not work if any body is being edited in the context of the multibody part.

To edit an explode step:
1. Use IPartDoc::ShowExploded to activate the explode view of interest.
2. Use IPartDoc::GetExplodedViewConfigurationName to get the configuration for the explode view.
3. Call IConfiguration::GetPartExplodeStep to access the explode step of interest.
4. Call IModelDocExtension::SelectByID2 to select:
   1. Bodies to move with Mark = 1.
   2. An explode direction entity (cylindrical face, conical face, linear edge, or axis) with Mark = 2.
5. Call ISelectionMgr::GetSelectedObject6 to get the bodies selected in step 4a.
6. Call IPartExplodeStep::SetBodies, passing in the bodies gotten in step 4a.
7. Call IPartExplodeStep::SetExplodeDirection, passing in the explode direction entity that was selected in step 4b. See Notes.
8. Modify other explode step properties.

Notes:

When editing the object entity for the explode direction, please bear in mind:

| If... | Then... |
|---|---|
| Both object and manipulator index are valid | Both object and manipulator index are set. |
| Manipulator index is valid, but object is invalid | Manipulator index is set, and object is unchanged. |
| Object is valid, but manipulator index is invalid | Object is set, and the manipulator index is reset to the Z direction index. |
| Both object and manipulator index are invalid | No values change. |

For more information, see Exploded Views in Multibody Parts topic in the SOLIDWORKS Design user-interface help.

To access explode steps of explode views of assemblies, see IExplodeStep.

## Availability

Listed as new in SOLIDWORKS 2020 SP0 by the release notes.

## Examples

- [Add Multibody Part Explode Step (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Multibody_Part_Explode_Step_Example.htm)
- [Add Multibody Part Explode Step (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Multibody_Part_Explode_Step_Example_VBNET.htm)
- [Add Multibody Part Explode Step (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Multibody_Part_Explode_Step_Example_CSharp.htm)

## Accessors

- `IConfiguration.AddPartExplodeStep`
- `IConfiguration.GetPartExplodeStep`
