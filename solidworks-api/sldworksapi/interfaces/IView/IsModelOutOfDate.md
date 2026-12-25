---
type: method
interface: IView
member: IsModelOutOfDate
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [drawings, ui]
---

# IView.IsModelOutOfDate

Gets whether the model in this drawing view is up-to-date with the current model.

## Signature

```csharp
System.Boolean IsModelOutOfDate()
```

## Return Value

True if the view is out of date, false if not

## Remarks

A model can be out-of-date in a Detached drawing where the model is not loaded, if any of the views in any of the sheets in the drawing refers to a model that has been modified and saved to disk since this drawing was last saved. This situation is flagged upon opening a document as well.

If you are using ISldWorks::OpenDoc6 with the silent option enabled, this warning is returned via the Warnings argument by value swFileLoadWarning_ModelOutOfDate. If you print this drawing and have the swRapidDraftPrintOutOfSynchWaterMark user preference enabled (see ISldWorks::SetUserPreferenceToggle), then the printout will indicate this drawing as being out-of-synch.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `IView.IsModelLoaded`
- `IView.LoadModel`
