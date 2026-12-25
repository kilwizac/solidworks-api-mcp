---
type: method
interface: IMacroFeatureData
member: ISetSelections2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, selections]
---

# IMacroFeatureData.ISetSelections2

Sets the selected objects for the macro feature.

## Signature

```csharp
void ISetSelections2(System.Int32 SelCount, ref System.Object Objects, ref System.Int32 SelMarks, ref View DrViews)
```

## Parameters

- `SelCount` (System.Int32): Number of selected objects
- `Objects` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of objects as defined in swSelectType_e of size SelCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `SelMarks` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of marks (integers or longs) of size SelCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `DrViews` (View):

  - in-process, unmanaged C++: Pointer to an array of drawing views of size selCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

The method expects to be passed three arrays of the same size.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `IMacroFeatureData.GetSelections3`
- `IMacroFeatureData.IGetSelections3`
- `IMacroFeatureData.SetSelections2`
- `IMacroFeatureData.GetSelectionCount`
