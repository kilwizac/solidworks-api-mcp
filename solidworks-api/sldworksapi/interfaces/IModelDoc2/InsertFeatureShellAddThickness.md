---
type: method
interface: IModelDoc2
member: InsertFeatureShellAddThickness
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.InsertFeatureShellAddThickness

Adds thickness to a face in a multi-thickness shell feature.

## Signature

```csharp
void InsertFeatureShellAddThickness(System.Double Thickness)
```

## Parameters

- `Thickness` (System.Double): Shell thickness in meters

## Remarks

This method works with IModelDoc2::InsertFeatureShell to create a multi-thickness shell as follows:
1. Select the faces to remove to create the shell feature by calling IModelDocExtension::SelectByID2 with Marks of 1.
2. Select faces with alternate thicknesses using Marks of 2.
3. Call this method once for each of the faces selected in step 2.
4. Call IModelDoc2::InsertFeatureShell.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
