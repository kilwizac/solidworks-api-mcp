---
type: pattern
title: System Options and Document Properties
categories: [documents]
---

# System Options and Document Properties

You can get and set SOLIDWORKS Design system options and document properties (also called user preferences) using SOLIDWORKS API enumerators and methods.

As of SOLIDWORKS 2020 SP03.1, SOLIDWORKS Design can also run on the 3DEXPERIENCE platform as SOLIDWORKS Design connected to the 3DEXPERIENCE platform. User preferences that are specific to or not supported in SOLIDWORKS Design connected to the 3DEXPERIENCE platform are annotated as such. If you try to set a user preference that is unsupported in SOLIDWORKS Design connected to the 3DEXPERIENCE platform, the action is blocked. To find these user preferences, enter SOLIDWORKS Design connected to the 3DEXPERIENCE platform (in double quotes) in the Search tab.

To determine which enumerator corresponds with which system option or document property, you can:
- change a system or document setting in the user interface while recording a macro. Then edit the macro to identify the name and value of the enumerator that corresponds to the setting you just changed and to also identify the name of the method used to change (i.e., set) it. See the System Options and Document Properties Get/Set Methods table at the end of this topic for a list of methods that get and set system-option and document-property enumerators.
  - or -
- locate the system option or document property in the SOLIDWORKS Design user interface and click the link that corresponds to it in the Settings and Enumerators table in this topic. Each link opens a topic that contains a:
  - screen shot of the user-interface dialog or menu corresponding to that system option or document property.
  - table containing all of the settings for that system option or document property and the enumerator and methods that get or set it.

Remember to reset any option or property back to its original state after the operation completes. System-option settings persist across SOLIDWORKS sessions.

Settings and Enumerators

NOTE: Unlinked text indicates that an enumerator does not exist for that system option, document property, manager pane option, or menu item. Unlinked text is shown to help you more easily map the text in the table with the text shown on the specified tabs, manager panes, toolbars, and menus in the user interface.

| Tools > Options > System Options tab | Tools > Options > Document Properties tab | File menu | View menu | Insert menu | Tools menu | Window menu | Toolbars |
|---|---|---|---|---|---|---|---|
| Appears on tab: General; 3DEXPERIENCE Integration (SOLIDWORKS Design connected to the 3DEXPERIENCE platform only); MBD (SOLIDWORKS Design only); Drawings; Display Style; Area Hatch/Fill; Performance; Colors; Sketch; Relations/Snaps; Display; Selection; Performance; Assemblies; External References; Default Templates; File Locations; FeatureManager; Spin Box Increments; View; Backup/Recover (Backup for SOLIDWORKS Design only); Touch; Hole Wizard/Toolbox; File Explorer (SOLIDWORKS Design only); Search (SOLIDWORKS Design only); Collaboration (SOLIDWORKS Design only); Messages/Errors/Warnings; Synchronize Settings (SOLIDWORKS Design connected to the 3DEXPERIENCE platform only); Import; Export; Does not appear on tab: Miscellaneous | Appears on tab: Drafting Standard; Annotations; Balloons; Datums; Geometric; Tolerances; Location Label; (drawings only); Notes; Revision Clouds; Surface; Finishes; Weld Symbols; Borders (drawings only); Dimensions; Angle; Angular Running; Arc Length; Chamfer; Diameter; Hole Callout; Linear; Ordinate; Radius; Centerlines/Center Marks (drawings only); DimXpert (drawings only); Tables; Bend (parts and drawings only); Bill of Materials; General; Hole (drawings only); Punch (drawings only); Revision (drawings only); Title Block Table (parts and assemblies only); Weld (drawings only); DimXpert (parts and assemblies only); Size Dimension; Location Dimension; Chain Dimension; Geometric Tolerance; Chamfer Controls; Display Options; Views (drawings only); Auxiliary; Detail; Section; Orthographic; Other; Virtual Sharps; Detailing; Drawing Sheets (drawings only); Grid/Snap; Units; Line Font (drawings only); Line Style (drawings only); Line Thickness (drawings only); Model Display (parts and assemblies only); Material Properties (parts only); Image Quality; Sheet Metal MBD (parts only); Sheet Metal; Weldments; Plane Display (parts and assemblies only); Configurations (parts and assemblies only); Mates (assemblies only); Performance (drawings only); Does not appear on tab: Miscellaneous | > Open; > Files of type; > Mesh Files; > Options; > System Options; > Import; > STL/OBJ/OFF/PLY/PLY2; > VRML; > Options; > System Options; > Import; > VRML; > 3D Manufacturing Format; > Options; > System Options; > Import; > 3MF; > IDF; > Options; > System Options; > Import; > IDF; > Inventor, Catia V5, ProE/Creo, Unigraphics/NX, or Solid Edge; > Options; > System Options; > Import; > Inventor/Catia V5/Creo/NX/Solid Edge; > STEP AP203/214/242, IGES, or ACIS; > Options; > System Options; > Import; > STEP/IGES/ACIS; > SLDXML; > Options; > System Options; > Import; > SLDXML; > other type of file; > Options; > System Options; > Import; > General; > Save As; > Save as type; > Parasolid or Parasolid Binary; > Options; > System Options; > Export; > Parasolid; > Save; > Export (sheet; metal parts only); > IGES; > Options; > System Options; > Export; > IGES 5.3; > STEP AP203 or STEP AP214; > Options; > System Options; > Export; > STEP; > IFC 2x3 or IFC 4; > Options; > System Options; > Export; > IFC; > ACIS; > Options; > System Options; > Export; > ACIS; > VRML; > Options; > System Options; > Export; > VRML; > STL; > Options; > System Options; > Export; > STL; > VDAFS; > Options; > System Options; > Export; > VDA; > 3D Manufacturing Format (*.3mf); > Options; > System Options; > Export; > 3MF; > Additive Manufacturing File (*.amf); > Options; > System Options; > Export; > AMF; > Polygon File Format (*.ply); > Options; > System Options; > Export; > PLY; > eDrawings; > Options; > System Options; > Export; > EDRW/EPRT/EASM; > Adobe Portable Document Format; > Save as 3D PDF; > Options; > System Options; > Export; > 3DPDF; > Options; > System Options; > Export; > PDF; > Adobe Photoshop Files, Portable Network Graphics, JPEG, or Tif; > Options; > System Options; > Export; > TIF/PSD/JPG/PNG; > Dwg or Dxf; (parts and drawings only); > Options; > System Options; > Export; > DXF/DWG; > Part (assemblies only); > Options; > System Options; > Export; > SLDPRT from assembly; > Page Setup; > Print; > Margins; > Line Thickness; > Print3D | > Display; > Modify; > Filter Modified Components (only for assemblies opened in Large Design Review mode with one or more modified components); > Hide / Show; > User Interface | > Mate (assemblies only) | > Component Selection (assemblies only); > Select Identical Components; > Sketch Entities; > Corner Rectangle or Center Rectangle or 3 Point Corner Rectangle or 3 Point Center Rectangle or Parallelogram; > Sketch Tools; > Trim; > Evaluate; > Mass Properties; > Customize; > Toolbars; > Mouse Gestures | > Viewport | Sketch Ink |

System Options and Document Properties Get/Set Methods

| System Options | Document Properties |
|---|---|
| ISldWorks::GetUserPreferenceDoubleValue; ISldWorks::SetUserPreferenceDoubleValue; ISldWorks::GetUserPreferenceIntegerValue; ISldWorks::SetUserPreferenceIntegerValue; ISldWorks::GetUserPreferenceStringListValue; ISldWorks::SetUserPreferenceStringListValue; ISldWorks::GetUserPreferenceStringValue; ISldWorks::SetUserPreferenceStringValue; ISldWorks::GetUserPreferenceToggle; ISldWorks::SetUserPreferenceToggle; ISldWorks::DownloadFromMySolidWorksSettings (download settings from SOLIDWORKS Design connected to the 3DEXPERIENCE platform); ISldWorks::UploadToMySolidWorksSettings (Upload settings to SOLIDWORKS Design connected to the 3DEXPERIENCE platform) | IModelDocExtension::GetUserPreferenceDouble; IModelDocExtension::SetUserPreferenceDouble; IModelDocExtension::GetUserPreferenceDoubleValueRange; IModelDocExtension::GetUserPreferenceInteger; IModelDocExtension::SetUserPreferenceInteger; IModelDocExtension::GetUserPreferenceString; IModelDocExtension::SetUserPreferenceString; IModelDocExtension::GetUserPreferenceTextFormat; IModelDocExtension::SetUserPreferenceTextFormat; IModelDocExtension::GetUserPreferenceToggle; IModelDocExtension::SetUserPreferenceToggle |

## See Also

- SOLIDWORKS Design Augmented
- SOLIDWORKS Macros: Overview
- System Options > General
- System Options > 3DEXPERIENCE Integration
- System Options > MBD
- System Options > Drawings
- System Options > Drawings > Display Style
- System Options > Drawings > AreaHatch/Fill
- System Options > Drawings > Performance
- System Options > Colors
- System Options > Sketch
- System Options > Sketch > Relations/Snaps
- System Options > Display
- System Options > Selection
- System Options > Performance
- System Options > Assemblies
- System Options > ExternalReferences
- System Options > Default Templates
- System Options > File Locations
- System Options > FeatureManager
- System Options > Spin Box Increments
- System Options > View
- System Options > Backup/Recover
- System Options > Touch
- System Options >Hole Wizard/Toolbox
- System Options > File Explorer
- System Options > Search
- System Options > Collaboration
- System Options > Messages/Errors/Warnings
- System Options > Synchronize Settings
- System Options > Import
- System Options > Export
- System Options > Miscellaneous
- Document Properties > Drafting Standard
- Document Properties > Annotations
- Document Properties > Annotations > Balloons
- Document Properties > Annotations > Datums
- Document Properties > Annotations > Geometric Tolerances
- Document Properties > Annotations > Location Label
- Document Properties > Annotations > Notes
- Document Properties > Annotations > Revision Clouds
- Document Properties > Annotations > Surface Finishes
- Document Properties > Annotations > Weld Symbols
- Document Properties > Borders (drawings only)
- Document Properties > Dimensions
- Document Properties > Dimensions > Angle
- Document Properties > Dimensions > Angular Running
- Document Properties > Dimensions > Arc Length
- Document Properties > Dimensions > Chamfer
- Document Properties > Dimensions > Diameter
- Document Properties > Dimensions > Hole Callout
- Document Properties > Dimensions > Linear
- Document Properties > Dimensions > Ordinate
- Document Properties > Dimensions > Radius
- Document Properties > Centerlines/CenterMarks
- Document Properties > DimXpert (DP_DraftingDimXpert)
- Document Properties > Tables
- Document Properties > Tables > Bend
- Document Properties > Tables > Bill Of Materials
- Document Properties > Tables > General
- Document Properties > Tables > Hole
- Document Properties > Tables > Punch
- Document Properties > Tables > Revision
- Document Properties > Tables > Title Block
- Document Properties > Tables > Weld
- Document Properties > DimXpert
- Document Properties > DimXpert > Size Dimension
- Document Properties > DimXpert > Location Dimension
- Document Properties > DimXpert > Chain Dimension
- Document Properties > DimXpert > Geometric Tolerance
- Document Properties > DimXpert > Chamfer Controls
- Document Properties > DimXpert > Display Options
- Document Properties > Views
- Document Properties > Views > Auxiliary
- Document Properties > Views > Detail
- Document Properties > Views > Section
- Document Properties > Views > Orthographic
- Document Properties > Views > Other
- Document Properties > Virtual Sharps
- Document Properties > Detailing
- Document Properties > Drawing Sheets
- Document Properties > Grid/Snap
- Document Properties > Units
- Document Properties > Line Font
- Document Properties > Line Thickness
- Document Properties > Model Display
- Document Properties > Material Properties
- Document Properties > Image Quality
- Document Properties > Sheet Metal MBD
- Document Properties > Sheet Metal
- Document Properties > Weldments
- Document Properties > Plane Display
- Document Properties > Configurations
- Document Properties > Mates
- Document Properties > Performance
- Document Properties > Miscellaneous
- File > Open
- System Options > Import > STL/OBJ/OFF/PLY/PLY2
- System Options > Import > VRML or 3MF
- System Options > Import > 3MF
- System Options > Import > IDF
- System Options > Import > Inventor/Catia V5/Creo/NX/Solid Edge
- System Options > Import > STEP/IGES/ACIS
- File > Open > Files of type > SLDXML > Options
- System Options > Import > General
- File > Save As
- System Options > Export > Parasolid
- File > Save As > Save as type > Parasolid or Parasolid Binary > Save > Export
- System Options > Export > IGES 5.3
- System Options > Export > STEP
- System Options > Export > IFC
- System Options > Export > ACIS
- System Options > Export > VRML
- System Options > Export > STL
- System Options > Export > 3MF
- System Options > Export > AMF
- System Options > Export > PLY
- System Options > Export > EDRW/EPRT/EASM
- System Options > Export > 3DPDF
- System Options > Export > PDF
- System Options > Export > TIF/PSD/JPG/PNG
- File > Save As > Save as type > Dxf or Dwg > Options
- System Options > Export > SLDPRT from assembly
- File > Page Setup
- File > Print
- File > Print > Margins
- File > Print > Line Thickness
- File > Print3D
- View > Display
- View > Modify > Filter Modified Components
- View > Hide / Show
- View > User Interface
- Insert > Mate (assemblies only)
- Tools > Component Selection > Select Identical Components
- Tools > Sketch Entities > Corner Rectangle or Center Rectangle or 3 Point Corner Rectangle or 3 Point Center Rectangle or Parallelogram
- Tools > Sketch Tools > Trim
- Tools > Evaluate > Mass Properties
- Tools > Customize > Toolbars
- Tools > Customize > Mouse Gestures
- Window > Viewport
- Sketch Ink Toolbar
