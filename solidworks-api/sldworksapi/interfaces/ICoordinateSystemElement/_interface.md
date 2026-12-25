---
type: interface
interface: ICoordinateSystemElement
docset: sldworksapi
deprecated: false
since_version: 2025 SP1
categories: [features]
---

# ICoordinateSystemElement

Allows access to a coordinate system element.

## Remarks

The normal channel of feature editing (IFeature::CreateDefinition, IFeature::ModifyDefinition) will not work for features created with coordinate system elements. In order to edit a feature created with a coordinate system element, you must:
1. Select the feature created with a coordinate system element.
2. Call the IModelDocExtension::RunCommand swCommands_e.swCommands_EditFeature to open a PropertyManager dialog for the selected object.
3. Call ISelectionMgr::GetSelectedObjectType3 to obtain the selection.
4. Test whether the selection is a coordinate system element.
5. If the selection is a coordinate system element, obtain the CoordinateSystemElement object.

'VBA

'---------------------------------------------------------------------
' Preconditions:
' 1. Open a part that contains an Axis1 created using a coordinate system element.
' 2. Open the Immediate window.
'
' Postconditions:
' 1. Examine the Immediate window to see the coordinate system element type as defined by swCoordSysElementType_e.
' 2. Examine the user interface. The specified coordinate system element should be selected.
'
'---------------------------------------------------------------------
Option Explicit
Dim swApp As SldWorks.SldWorks
Dim swModel As SldWorks.ModelDoc2
Dim swSelMgr As SldWorks.SelectionMgr
Dim iSelType As Long
Dim isCoordSysElmSelected As Boolean
Dim swCordSysElement As SldWorks.CoordinateSystemElement
Dim boolstatus As Boolean

Sub main()

Set swApp = Application.SldWorks

Set swModel = swApp.ActiveDoc
boolstatus = swModel.Extension.SelectByID2("Axis1", "AXIS", 0, 0, 0, False, 0, Nothing, 0)
swModel.Extension.RunCommand swCommands_e.swCommands_EditFeature, ""

Set swSelMgr = swModel.SelectionManager
iSelType = swSelMgr.GetSelectedObjectType3(1, -1)

If iSelType = swSelCOORDSYS Then

isCoordSysElmSelected = swSelMgr.IsCoordSysElementSelected(1, -1)

If isCoordSysElmSelected Then

Set swCordSysElement = swSelMgr.GetSelectedCoordSysElement(1, -1)
Debug.Print "Element type: " & swCordSysElement.GetElementType

End If

End If
swModel.Extension.RunCommand swCommands_e.swCommands_Dve_Rmb_Cancel, ""
Set swCordSysElement = Nothing

End Sub

## Availability

Listed as new in SOLIDWORKS 2025 SP1 by the release notes.

## Examples

- [Example on the help page of ICoordinateSystemElement](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICoordinateSystemElement.html)

## Accessors

- `ISelectionMgr.GetSelectedCoordSysElement`
