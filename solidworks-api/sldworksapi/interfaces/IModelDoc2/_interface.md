---
type: interface
interface: IModelDoc2
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
---

# IModelDoc2

Allows access to SOLIDWORKS documents: parts, assemblies, and drawings.

## Remarks

There are three main SOLIDWORKS document types:
- parts
- assemblies
- drawings

Each document type has its own object (IPartDoc, IAssemblyDoc, and IDrawingDoc) with its own set of related functions. For example, the IAssemblyDoc::AddComponent4 method exists on the IAssemblyDoc object because adding components is specific to assembly documents.

The SOLIDWORKS API also has functions that are common to all document types. For example, printing, saving, or determining the file name associated with a document would be common operations. To expose common document-level functions, the SOLIDWORKS API uses the IModelDoc2 object.

## Examples

- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)
- [Get Names of Creators of Features (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Creators_of_Features_Examples_CPlusCPlus_COM.htm)
- [Get Spline Points (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Spline_Points_Example_CPlusPlus_COM.htm)
- [Create Equation-driven Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_CSharp.htm)
- [Create Equation-driven Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VBNET.htm)
- [Create Equation-driven Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Extruded_Thin_Feature_Example_VB.htm)

## Accessors

- `IAssemblyDoc.GetEditTarget`
- `IAssemblyDoc.IGetEditTarget2`
- `IComponent2.GetModelDoc2`
- `IConfigurationManager.Document`
- `IEnumDocuments2.Next`
- `IFeatureManager.Document`
- `IMirrorPartFeatureData.GetModelDoc`
- `IModelDoc2.GetNext`
- `IModelDoc2.IGetNext`
- `IModelDocExtension.Document`
- `IModelViewManager.Document`
- `IModelWindow.ModelDoc`
- `IPartDoc.MirrorPart2`
- `ISketchManager.Document`
- `ISldWorks.ActivateDoc3`
- `ISldWorks.IActivateDoc3`
- `ISldWorks.ActiveDoc`
- `ISldWorks.IActiveDoc2`
- `ISldWorks.GetFirstDocument`
- `ISldWorks.IGetFirstDocument2`
- `ISldWorks.GetOpenDocument`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.IGetOpenDocumentByName2`
- `ISldWorks.INewDocument2`
- `ISldWorks.LoadFile4`
- `ISldWorks.NewDocument`
- `ISldWorks.OpenDoc7`
- `IView.ReferencedDocument`
